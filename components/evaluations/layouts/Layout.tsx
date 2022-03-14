import Footer from "components/Footer";
import { useSession } from "next-auth/react"
import { useRouter } from "next/router";
import { useEffect } from "react";
import LoaderPage from "../generals/LoaderPage";
import NavigationMenu from "../generals/NavigationMenu";

const Layout = ({ children }: { children: React.ReactNode }) => {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (!session && status != "loading") {
      router.push(`/login`);
    } else { 
      if (session && session.rol == 'user') {
        router.push('/evaluacion/EvaluacionExamenes');
      }
    }

  }, [session])

  return (
    <div>
      {session && session.rol == 'admin' && <div>
        <NavigationMenu />
        <div className="mx-2 sm:mx-4 lg:mx-6 mt-10 mb-36">
          {children}
        </div>
        <div className="fixed bottom-0 w-screen">
          <Footer />
        </div>

      </div>}
    </div>
  )
}

export default Layout