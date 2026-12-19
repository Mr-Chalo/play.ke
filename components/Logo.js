import { IoGameControllerOutline } from "react-icons/io5";

// Play KE wordmark in the same style as the original logo (purple pad, white name).
export default function Logo() {
  return (
    <span className="pk_logo" aria-label="Play KE">
      <IoGameControllerOutline className="pk_logo_pad" />
      <span>
        play<b>ke</b>
      </span>
    </span>
  );
}
