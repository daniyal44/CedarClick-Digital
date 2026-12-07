import LeadForm from './LeadForm'

// Contact uses the shared LeadForm so every enquiry path has the same honest
// behaviour: validate locally, prepare a message, and send it from the
// visitor's own email app. There is no fake server-side submission.
export default function ContactForm() {
  return (
    <LeadForm
      messageLabel="Tell us about the business goal"
      messagePlaceholder="What are you trying to grow, what is getting in the way, and what would a good outcome look like?"
      submitLabel="Prepare enquiry"
      trackingName="contact_enquiry_prepared"
    />
  )
}
