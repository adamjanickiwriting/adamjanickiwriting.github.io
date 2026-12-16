import { ui } from "@adamjanicki/ui";

export default function Footer() {
  return (
    <ui.footer
      vfx={{
        axis: "x",
        align: "center",
        justify: "center",
        marginTop: "xxl",
        paddingY: "xxl",
        borderTop: true,
      }}
    >
      <ui.p vfx={{ fontWeight: 5, margin: "none", textAlign: "center" }}>
        © 2026 Adam Janicki <br />
        adamjanickiwriting@gmail.com
      </ui.p>
    </ui.footer>
  );
}
