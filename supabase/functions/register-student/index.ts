
import { serve } from 'https://deno.land/std@0.177.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.7.1'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  // Handle CORS preflight request
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? ''
    )
    
    const authHeader = req.headers.get('Authorization')
    if (!authHeader) {
      return new Response(JSON.stringify({ error: 'No authorization header' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    // Get the parent user from the JWT token
    const { data: { user: parentUser }, error: userError } = await supabaseClient.auth.getUser(authHeader.replace('Bearer ', ''))
    
    if (userError || !parentUser) {
      return new Response(
        JSON.stringify({ error: 'Invalid token or user not found' }),
        {
          status: 401,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      )
    }
    
    // Check if the authenticated user is a parent
    const { data: isParent } = await supabaseClient
      .from('user_roles')
      .select('*')
      .eq('user_id', parentUser.id)
      .eq('role', 'parent')
      .maybeSingle()
      
    if (!isParent) {
      return new Response(
        JSON.stringify({ error: 'Only parents can register student accounts' }),
        {
          status: 403,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      )
    }
    
    // Parse the request body
    const { firstName, lastName, dateOfBirth } = await req.json()
    
    if (!firstName || !lastName || !dateOfBirth) {
      return new Response(
        JSON.stringify({ error: 'First name, last name, and date of birth are required' }),
        {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      )
    }
    
    // Create a random unique email and password for the student
    // This is for internal use only as the parent will manage the account
    const randomString = Math.random().toString(36).substring(2, 15)
    const email = `student_${randomString}@internal.codefusion.academy`
    const password = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
    
    // Create the student user
    const { data: authData, error: authError } = await supabaseClient.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: {
        first_name: firstName,
        last_name: lastName,
        date_of_birth: dateOfBirth,
        is_managed_by_parent: true,
        parent_id: parentUser.id
      }
    })
    
    if (authError || !authData.user) {
      return new Response(
        JSON.stringify({ error: authError?.message || 'Failed to create student account' }),
        {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      )
    }
    
    // Update the student's date of birth in the profiles table
    const { error: profileUpdateError } = await supabaseClient
      .from('profiles')
      .update({ date_of_birth: dateOfBirth })
      .eq('id', authData.user.id)
    
    if (profileUpdateError) {
      console.error('Failed to update profile:', profileUpdateError)
    }
    
    // Assign student role to the new user
    const { error: roleError } = await supabaseClient
      .from('user_roles')
      .insert({ user_id: authData.user.id, role: 'student' })
    
    if (roleError) {
      console.error('Failed to assign student role:', roleError)
    }
    
    // Create parent-student relationship
    const { error: relationshipError } = await supabaseClient
      .from('parent_student_relationships')
      .insert({ 
        parent_id: parentUser.id,
        student_id: authData.user.id,
        is_primary_parent: true
      })
    
    if (relationshipError) {
      console.error('Failed to create parent-student relationship:', relationshipError)
    }
    
    // Return the student information (but not the password)
    return new Response(
      JSON.stringify({
        message: 'Student account created successfully',
        student: {
          id: authData.user.id,
          firstName,
          lastName,
          dateOfBirth
        }
      }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    )
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return new Response(
      JSON.stringify({ error: errorMessage }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    )
  }
})
