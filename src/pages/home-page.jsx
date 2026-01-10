import { ContactList } from "../components/contacts";
import { PageLayout } from "../components/layouts";


function HomePage() {
  return (
    <PageLayout>
      <ContactList />
    </PageLayout>
  )
}

export default HomePage;