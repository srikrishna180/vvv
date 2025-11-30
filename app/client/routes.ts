import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("pages/ABC.tsx"),
  route("contact-us", "pages/Contact-us.tsx"),
  route("privacy-policy", "pages/privacy-policy.tsx"),
  route("terms-of-service", "pages/terms-of-service.tsx"),
    // route("abc", "pages/ABC.tsx"),
] satisfies RouteConfig[];
