import ItemList from "@/components/ItemList";
import { NOTICE_CATS } from "@/lib/data";

export default function NoticesPage() {
  return <ItemList type="notice" categories={NOTICE_CATS} heading="Community Notices" />;
}
