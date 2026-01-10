import { Jumbotron } from "../../ui";

function PageLayout({ children, jumbotron }) {
  return (
    <>
      {jumbotron && (<Jumbotron {...jumbotron} />)}
      <div className="container py-3">
        {children}
      </div>
    </>
  )
}

export default PageLayout;