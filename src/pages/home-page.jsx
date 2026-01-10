import { useState } from "react";
import { ContactFinder, ContactList } from "../components/contacts";
import { PageLayout } from "../components/layouts";


function HomePage() {
  const [nameOrLastName, setNameOrLastName] = useState();

  const handleFinderChange = (nameOrLastName) => setNameOrLastName(nameOrLastName);

  return (
    <PageLayout>
      <ContactFinder onChange={handleFinderChange}/>
      <ContactList nameOrLastName={nameOrLastName} />
    </PageLayout>
  )
}

export default HomePage;