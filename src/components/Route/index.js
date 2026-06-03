import { adminRoute } from "./admin.route";
import { publicRoute } from "./public.route";
import { clientRoute} from "./client.route"


export const route = [
  {...publicRoute},
  {...clientRoute},
  {...adminRoute}
]