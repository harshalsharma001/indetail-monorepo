'use client'

import ClientBoard from "@/app/components/ClientsBoard";
import { useParams } from "next/navigation";

export default function Home() {
    const {id} = useParams();
  return <ClientBoard id={id} />;
}
