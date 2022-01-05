
import Footer from "components/Footer";
import { useSession } from "next-auth/client"
import { useRouter } from "next/router";
import { useEffect } from "react";

import NavigationMenu from "../generals/NavigationMenu";

const Layout = ({ children }: { children: React.ReactNode }) => {
  const [session, loading] = useSession();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !session) {
      router.push('/');
    }
    if (session && session.rol == 'user') {
      router.push('/evaluacion/EvaluacionExamenes');
    }
  }, [session])
  return (
    <div>
      <NavigationMenu />
      <div className="mx-2 sm:mx-4 lg:mx-6 mt-10 mb-36">
        {children}
      </div>
      <div className="fixed bottom-0 w-screen">
        <Footer />
      </div>

    </div>
  )
}

export default Layout