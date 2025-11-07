
'use client';
import {useSession} from "next-auth/react";
import {signOut} from "next-auth/react";
import Link from "next/link";
export default function DashboardPage() {
    const {data:session, status} = useSession();
    
  return <> 
  {session?.user ? ( <div> connected</div>):(

<Link href="/login">  
Please login to access the Dashboard
</Link>
    
  )}
  
  
  <div> Dashboard Page - Protected Content</div>  
  
  
  
  </>;

}