"use client";
import DarkModeToggle from "./ToggleBackgroundButton";
import { ChartPieIcon } from "lucide-react";
import { Container, Nav, Navbar, NavDropdown } from "react-bootstrap";

const organizationMenu = [
  {
    name: "Organization",
    description: "Organization Management",
    href: "/organizations",
    icon: ChartPieIcon,
  },
  {
    name: "Office",
    description: "Office Management",
    href: "/offices",
    icon: ChartPieIcon,
  },
  {
    name: "Department",
    description: "Department Management",
    href: "/departments",
    icon: ChartPieIcon,
  },
  {
    name: "Wing-Section",
    description: "Wing Section Management",
    href: "/wing-sections",
    icon: ChartPieIcon,
  },
  {
    name: "Designation",
    description: "Designation Management",
    href: "/designations",
    icon: ChartPieIcon,
  },
];
const adminMenu = [
  {
    name: "Admin",
    description: "Admin Management",
    href: "/admin",
    icon: ChartPieIcon,
  },
  {
    name: "User",
    description: "User Management",
    href: "/users",
    icon: ChartPieIcon,
  },
  {
    name: "Role",
    description: "Role Management",
    href: "/roles",
    icon: ChartPieIcon,
  },
  {
    name: "Permission",
    description: "Permission Management",
    href: "/permissions",
    icon: ChartPieIcon,
  },
];

export default function AppNavbar() {
  return (
    <Navbar className="flex justify-between items-center px-6 py-4 bg-white dark:bg-gray-800 shadow-md">
      <Container fluid>
        <Navbar.Brand href="#home">IP Inventory Management System</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbar-dark-example" />
        <Navbar.Collapse id="navbar-dark-example">
          <Nav>
            <Nav.Item>
              <Nav.Link eventKey="1" href="/">
                Home
              </Nav.Link>
            </Nav.Item>
            <NavDropdown
              id="nav-dropdown-dark-example"
              title="Organization"
              menuVariant="dark"
            >
              {organizationMenu.map((item) => (
                <NavDropdown.Item key={item.href} href={item.href}>
                  {item.name}
                </NavDropdown.Item>
              ))}
            </NavDropdown>
            <NavDropdown
              id="nav-dropdown-dark-example"
              title="Admin"
              menuVariant="dark"
            >
              {adminMenu.map((item) => (
                <NavDropdown.Item key={item.href} href={item.href}>
                  {item.name}
                </NavDropdown.Item>
              ))}
            </NavDropdown>
            <Nav.Item>
              <Nav.Link href="/ips">Networks</Nav.Link>
            </Nav.Item>
          </Nav>
        </Navbar.Collapse>
        <DarkModeToggle />
      </Container>
    </Navbar>
  );
}
