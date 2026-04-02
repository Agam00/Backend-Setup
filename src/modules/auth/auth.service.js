import ApiError from "../../common/utils/api-error.js";
import User from "./auth.model.js";
import {
  generateToken,
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from "../../common/utils/jwt.utils.js";

const hash = (token) =>
  crypto.createHash("sha256").update(rawToken).digest("hex");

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

const login = async ({ email, password }) => {
  const user = await User.findOne({ email }).select("+password");
  if (!user) throw ApiError.unauthorized("Invalid email or Password");

  //somehow will check pass

  if (!user.verified) {
    throw ApiError.forbidden("Please Verify your email before login");
  }

  const accesstoken = generateAccessToken({ id: user._id, role: user.role });
  const refreshtoken = generateRefreshToken({ id: user._id });

  user.refreshtoken = hash(refreshtoken);

  await user.save({ validateBeforeSave: false });

  const userObj = user.toObject();
  delete userObj.password;
  delete userObj.refreshtoken;

  return { userObj, accesstoken, refreshtoken };
};

const refresh = async (token) => {
  if (!token) throw ApiError.unauthorized("Refresh token is missing");
  const decoded = verifyRefreshToken(token);

  const user = await User.findById(decoded.id).select("+refreshtoken");
  if (!user) throw ApiError.unauthorized("User not Found");

  if (user.refreshtoken !== hash(token)) {
    throw ApiError.unauthorized("Invalid refresh token");
  }

  const accesstoken = generateAccessToken({ id: user._id, role: user.role });
  const refreshtoken = generateRefreshToken({ id: user._id, role: user.role });

  user.refreshtoken = hash(refreshtoken);
  await user.save({ validateBeforeSave: false });

  const userObj = user.toObject();
  delete userObj.refreshtoken;

  return { userObj, accesstoken, refreshtoken };
};

const logout = async (userID) => {
  const user = await User.findByIdAndUpdate(userID, { refreshtoken: null });
  if (!user) throw ApiError.unauthorized("User not found");
};

const forgotPassword = async (email) => {
  const user = await User.findOne({ email });
  if (!user) throw ApiError.notFound("No account with that Email");

  const { rawToken, hashedToken } = generateToken();

  user.resetPasswordToken = hashedToken;
  user.resetPasswordExpires = Date.now() + 15 * 60 * 1000;

  await user.save();

  //todo : email nhi bhejna ata 
};

export { register };
