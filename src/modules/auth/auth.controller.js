import * as authService from "./auth.service.js";
import ApiResonse from "../../common/utils/api-response.js";

const register = async (req, res) => {
  //will do something
  const user = await authService.register(req.body);
  ApiResonse.created(res, "Register Success", user);
};

export { register };
