import { useFetcher } from "react-router-dom";
import Button from "../../ui/Button";
import { updateOrder } from "../../services/apiRestaurant";

function UpdateOrder({ order }) {
  const fetcher = useFetcher();

  return (
    <fetcher.Form method="PATCH" className="text-right">
      <Button type="primary">Make priority</Button>;
    </fetcher.Form>
  );
}

export async function action({ request, params }) {
  //params gives us the order ID (from the url)
  const data = { priority: true };
  await updateOrder(params.orderId, data);
  return null;
} //logic to update order , we need an action

export default UpdateOrder;
