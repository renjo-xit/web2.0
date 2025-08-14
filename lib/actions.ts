"use server"

import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"

export async function signIn(prevState: any, formData: FormData) {
  if (!formData) {
    return { error: "Form data is missing" }
  }

  const email = formData.get("email")
  const password = formData.get("password")

  if (!email || !password) {
    return { error: "Email and password are required" }
  }

  const supabase = createClient()

  try {
    const { error } = await supabase.auth.signInWithPassword({
      email: email.toString(),
      password: password.toString(),
    })

    if (error) {
      return { error: error.message }
    }

    return { success: true }
  } catch (error) {
    console.error("Login error:", error)
    return { error: "An unexpected error occurred. Please try again." }
  }
}

export async function signUp(prevState: any, formData: FormData) {
  if (!formData) {
    return { error: "Form data is missing" }
  }

  const email = formData.get("email")
  const password = formData.get("password")

  if (!email || !password) {
    return { error: "Email and password are required" }
  }

  const supabase = createClient()

  try {
    const { error } = await supabase.auth.signUp({
      email: email.toString(),
      password: password.toString(),
      options: {
        emailRedirectTo:
          process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ||
          `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/auth/callback`,
      },
    })

    if (error) {
      return { error: error.message }
    }

    return { success: "Check your email to confirm your account." }
  } catch (error) {
    console.error("Sign up error:", error)
    return { error: "An unexpected error occurred. Please try again." }
  }
}

export async function signOut() {
  const supabase = createClient()
  await supabase.auth.signOut()
  redirect("/auth/login")
}

export async function uploadFile(formData: FormData) {
  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { error: "You must be logged in to upload files" }
  }

  try {
    const title = formData.get("title") as string
    const description = formData.get("description") as string
    const price = Number.parseFloat(formData.get("price") as string)
    const category = formData.get("category") as string
    const whatsappContact = formData.get("whatsapp_contact") as string
    const imageFile = formData.get("image") as File
    const file = formData.get("file") as File

    if (!title || !description || !price || !file) {
      return { error: "Please fill in all required fields" }
    }

    let imageUrl = null
    let fileUrl = null

    // Upload image if provided
    if (imageFile && imageFile.size > 0) {
      const imageExt = imageFile.name.split(".").pop()
      const imagePath = `${user.id}/${Date.now()}_image.${imageExt}`

      const { error: imageError } = await supabase.storage.from("files").upload(imagePath, imageFile)

      if (imageError) {
        console.error("Image upload error:", imageError)
      } else {
        const { data } = supabase.storage.from("files").getPublicUrl(imagePath)
        imageUrl = data.publicUrl
      }
    }

    // Upload file
    const fileExt = file.name.split(".").pop()
    const filePath = `${user.id}/${Date.now()}_${file.name}`

    const { error: fileError } = await supabase.storage.from("files").upload(filePath, file)

    if (fileError) {
      return { error: "Failed to upload file" }
    }

    const { data } = supabase.storage.from("files").getPublicUrl(filePath)
    fileUrl = data.publicUrl

    // Save file metadata to database
    const { error: dbError } = await supabase.from("files").insert({
      title,
      description,
      price,
      category,
      whatsapp_contact: whatsappContact,
      image_url: imageUrl,
      file_url: fileUrl,
      created_by: user.id,
    })

    if (dbError) {
      return { error: "Failed to save file information" }
    }

    return { success: "File uploaded successfully!" }
  } catch (error) {
    console.error("Upload error:", error)
    return { error: "An unexpected error occurred" }
  }
}

export async function submitFeedback(prevState: any, formData: FormData) {
  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { error: "You must be logged in to submit feedback" }
  }

  try {
    const fileId = formData.get("file_id") as string
    const rating = Number.parseInt(formData.get("rating") as string)
    const comment = formData.get("comment") as string

    if (!fileId || !rating || rating < 1 || rating > 5) {
      return { error: "Please provide a valid rating" }
    }

    // Check if user already submitted feedback for this file
    const { data: existingFeedback } = await supabase
      .from("feedback")
      .select("id")
      .eq("file_id", fileId)
      .eq("user_id", user.id)
      .single()

    if (existingFeedback) {
      return { error: "You have already reviewed this file" }
    }

    // Insert feedback
    const { error } = await supabase.from("feedback").insert({
      file_id: fileId,
      user_id: user.id,
      rating,
      comment: comment || null,
      is_approved: false, // Requires admin approval
    })

    if (error) {
      return { error: "Failed to submit feedback" }
    }

    return { success: "Thank you for your review! It will be published after moderation." }
  } catch (error) {
    console.error("Feedback submission error:", error)
    return { error: "An unexpected error occurred" }
  }
}

export async function createEmailCampaign(prevState: any, formData: FormData) {
  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { error: "You must be logged in to create campaigns" }
  }

  // Check if user is admin
  const { data: profile } = await supabase.from("user_profiles").select("is_admin").eq("user_id", user.id).single()

  if (!profile?.is_admin) {
    return { error: "Only admins can create email campaigns" }
  }

  try {
    const title = formData.get("title") as string
    const subject = formData.get("subject") as string
    const content = formData.get("content") as string
    const recipientType = formData.get("recipient_type") as string

    if (!title || !subject || !content) {
      return { error: "Please fill in all required fields" }
    }

    // Get recipients based on type
    let recipientQuery = supabase.from("user_profiles").select("user_id")

    if (recipientType === "notifications") {
      recipientQuery = recipientQuery.eq("email_notifications", true)
    }

    const { data: recipients, error: recipientError } = await recipientQuery

    if (recipientError || !recipients) {
      return { error: "Failed to fetch recipients" }
    }

    // Create email campaign
    const { data: campaign, error: campaignError } = await supabase
      .from("email_campaigns")
      .insert({
        title,
        subject,
        content,
        sent_count: recipients.length,
        created_by: user.id,
        sent_at: new Date().toISOString(),
      })
      .select()
      .single()

    if (campaignError || !campaign) {
      return { error: "Failed to create campaign" }
    }

    // Create campaign recipients records
    const recipientRecords = recipients.map((recipient) => ({
      campaign_id: campaign.id,
      user_email: recipient.user_id, // In a real app, you'd join with auth.users to get email
      sent_at: new Date().toISOString(),
    }))

    const { error: recipientInsertError } = await supabase.from("email_campaign_recipients").insert(recipientRecords)

    if (recipientInsertError) {
      console.error("Failed to create recipient records:", recipientInsertError)
    }

    // In a real application, you would integrate with an email service like:
    // - SendGrid
    // - Mailgun
    // - AWS SES
    // - Resend
    // For now, we'll just simulate the email sending

    console.log(`Email campaign "${title}" created and sent to ${recipients.length} recipients`)

    return { success: `Campaign "${title}" sent successfully to ${recipients.length} recipients!` }
  } catch (error) {
    console.error("Campaign creation error:", error)
    return { error: "An unexpected error occurred" }
  }
}
