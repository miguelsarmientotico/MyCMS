
import { useSession } from "next-auth/client"
import { useRouter } from "next/router";
import { useEffect } from "react";
import Footer from "../generals/Footer";
import NavigationMenuUser from "../generals/NavigationMenuUser";

const LayoutUser = ({ children }: { children: React.ReactNode }) => {
  const [session, loading] = useSession();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !session) {
      router.push('/');
    }
  }, [session])
  return (
    <div>
      <NavigationMenuUser />

      <div className="mx-2 sm:mx-4 lg:mx-6 mt-10">
        {children}
      </div>
      <Footer />
    </div>
  )
}

export default LayoutUser