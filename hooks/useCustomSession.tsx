import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { useEffect } from "react";
import { UrlObject } from "url";

export const useCustomSession = (redirect: string) => {
  const router = useRouter();
  const { data: session, status } = useSession();

  useEffect(() => {
    if (!session && status != "loading") {
      let loginWithOrigin: UrlObject = {
        pathname:`/${redirect}`,
        query:{origin: router.asPath}
      }
      router.push(loginWithOrigin);
      
    }
  }, [session])
  return { session: session, router: router };
}

export const useGetCustomSession = () => {
  const { data: session, status } = useSession();
  return session;
}

export default useCustomSession