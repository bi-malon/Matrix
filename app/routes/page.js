import ItemList from "@/components/ItemList";
import { ROUTE_CATS } from "@/lib/data";

export default function RoutesPage() {
  return <ItemList type="route" categories={ROUTE_CATS} heading="Routes & Alerts" />;
}
