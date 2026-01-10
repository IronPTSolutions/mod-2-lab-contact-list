import { ContactForm } from "../components/contacts";
import { PageLayout } from "../components/layouts";

function CreateContactPage() {
  return (
    <PageLayout
      jumbotron={{
        title: 'New Contact',
        subtitle: 'Start building your network by adding contact information.'
      }}
    >
      <h3 className="fw-lighter mb-2">Add new contact</h3>
      <ContactForm />
    </PageLayout>
  )
}

export default CreateContactPage;