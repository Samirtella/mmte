import { type RouteConfig, index, route } from "@react-router/dev/routes";
 
export default [
    index("routes/home.tsx"),
    route("auth/login","routes/auth/Login.tsx"),

    route("", "routes/dashboard/layout.tsx", [
        route("admin-dashboard", "routes/dashboard/admin/Dashboard.tsx"),
        route("admin-agrement", "routes/dashboard/admin/Agrement.tsx"),
        route("admin-agrement-detail", "routes/dashboard/admin/DetailAgrement.tsx"),
        route("admin-partenaire", "routes/dashboard/admin/Partenaire.tsx"),
        route("admin-partner-detail", "routes/dashboard/admin/DetailPartner.tsx"),
        route("admin-douanes", "routes/dashboard/admin/Douanes.tsx"),
    ])
    
] satisfies RouteConfig;
