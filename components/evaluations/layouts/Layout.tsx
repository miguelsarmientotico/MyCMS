
import { useSession } from "next-auth/react"
import { useRouter } from "next/router";
import { useEffect } from "react";
import LoaderPage from "../generals/LoaderPage";
import NavigationMenu from "../generals/NavigationMenu";
import Footer from 'components/Footer';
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
        <div className="min-h-evaluacion">
          <NavigationMenu />
          <div className="mx-2 sm:mx-4 lg:mx-6 mt-10 mb-2">
            {children}
          </div>
        </div>
        <Footer />
      </div>}
    </div>
  )
}

export default Layout