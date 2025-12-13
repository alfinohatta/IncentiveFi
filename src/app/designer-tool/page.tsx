import DesignerToolClient from "./designer-tool-client";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";

export default function DesignerToolPage() {
  return (
    <div className="flex min-h-screen flex-col">
       <Header />
        <main className="flex-grow container py-12 md:py-16">
            <div className="mx-auto max-w-4xl">
                <DesignerToolClient />
            </div>
        </main>
       <Footer />
    </div>
  );
}
