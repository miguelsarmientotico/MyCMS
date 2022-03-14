import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { useEffect } from "react";

export const useCustomSession = (redirect: string) => {
  const router = useRouter();
  const { data: session, status } = useSession();

  useEffect(() => {
    if (!session && status != "loading") {
      router.push(`/${redirect}`);
    }
  }, [session])
  return { session: session, router: router };
}

export const useGetCustomSession = () => {
  const { data: session, status } = useSession();
  return session;
}

export default useCustomSession