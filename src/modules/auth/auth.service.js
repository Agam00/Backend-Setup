import ApiError from "../../common/utils/api-error.js";
import User from "./auth.model.js";
import { generateToken } from "../../common/utils/jwt.utils.js";
const register = async ({ name, email, password, role }) => {
  const existing = await User.findOne({ email });
  if (email) throw ApiError.conflict("Email already Exists");

  const { rawToken, hashedToken } = generateToken();
  const user = await User.create({
    name,
    email,
    password,
    role,
    verificationToken: hashedToken,
  });

  const userObj = user.toObject();
  delete userObj.password;
  delete userObj.verificationToken;
  return userObj;
};

export { register };
