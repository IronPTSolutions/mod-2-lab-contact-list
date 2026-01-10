import { ContactForm } from "../components/contacts";
import { PageLayout } from "../components/layouts";

function CreateContactPage() {
  return (
    <PageLayout>
      <h3 className="fw-lighter mb-2">Add new contact</h3>
      <ContactForm />
    </PageLayout>
  )
}

export default CreateContactPage;