
import Footer from "components/Footer";
import useCustomSession from "hooks/useCustomSession";
import { useRouter } from "next/router";
import { useEffect } from "react";

import NavigationMenuUser from "../generals/NavigationMenuUser";

const LayoutUser = ({ children }: { children: React.ReactNode }) => {
  const { session, router } = useCustomSession("/login");
  return (
    <div>
      <div className="min-h-evaluacion">
        <NavigationMenuUser />

        <div className="mx-2 sm:mx-4 lg:mx-6 mt-10 mb-2" >
          {children}
        </div>
      </div>
      <Footer />

    </div>
  )
}

export default LayoutUser