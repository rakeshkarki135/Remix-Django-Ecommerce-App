import { withBaseIcon } from "react-icons-kit";
import { eye } from "react-icons-kit/feather/eye";
import { eyeOff } from "react-icons-kit/feather/eyeOff";
import { shoppingCart } from "react-icons-kit/feather";
import { trash } from "react-icons-kit/feather/trash";
import { minusSquare } from "react-icons-kit/feather/minusSquare";
import { plusSquare } from "react-icons-kit/feather/plusSquare";

const SideIconContainer = withBaseIcon({
  size: 18,
  style: { color: "#000000" },
});

export const EyeIcon = () => <SideIconContainer icon={eye} />;
export const EyeOffIcon = () => <SideIconContainer icon={eyeOff} />;
export const ShoppingCartIcon = () => (
  <SideIconContainer
    icon={shoppingCart}
    size={25}
    style={{ color: "#FFFAFA" }}
  />
);
export const minusIcon = () => (
  <SideIconContainer icon={minusSquare} size={20} />
);
export const plusIcon = () => <SideIconContainer icon={plusSquare} size={20} />;
export const deleteIcon = () => <SideIconContainer icon={trash} size={20} />;
