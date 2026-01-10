import { PageLayout } from "../components/layouts";
import { RegisterForm } from "../components/users";

function RegisterPage() {
  return (
    <PageLayout
      jumbotron={{
        title: 'Join Us',
        subtitle: 'Create an account or sign in to start organizing your contacts.'
      }}
    >
      <div className="row justify-content-center mt-4">
        <div className="col-12 col-md-4">
          <h3 className="fw-light">Register</h3>
          <RegisterForm />
        </div>
      </div>
    </PageLayout>
  )
}

export default RegisterPage;
