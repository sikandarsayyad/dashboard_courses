import { useState } from "react";
import "./App.css";
import Layout from "./layouts/Layout";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import EligibilityForms from "./pages/EligibilityForms";
import Orders from "./pages/Orders";
import Booking from "./pages/Booking";
import Center from "./pages/Center";
import Customers from "./pages/Customers";
import Delegates from "./pages/Delegates";
import Inventory from "./pages/Inventory";
import Certificates from "./pages/Certificates";
import DuplicateCards from "./pages/DuplicateCards";
import Reports from "./pages/Reports";
import CompanySettings from "./pages/settings/CompanySettings";
import BookingsSettings from "./pages/settings/BookingsSettings";
import CertificatesSettings from "./pages/settings/CertificatesSettings";
import ChatSettings from "./pages/settings/ChatSettings";
import CurrencySettings from "./pages/settings/CurrencySettings";
import EmailSettings from "./pages/settings/EmailSettings";
import ImportExport from "./pages/settings/ImportExport";
import SystemBackup from "./pages/settings/SystemBackup";
import UsersRoles from "./pages/settings/UsersRoles";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="eligibility-form" element={<EligibilityForms />} />
          <Route path="orders" element={<Orders />} />
          <Route path="bookings" element={<Booking />} />
          <Route path="centers" element={<Center />} />
          <Route path="customers" element={<Customers />} />
          <Route path="delegates" element={<Delegates />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="certificates" element={<Certificates />} />
          <Route path="duplicates-cards" element={<DuplicateCards />} />
          <Route path="reports" element={<Reports />} />
          <Route path="settings/company-settings" element={<CompanySettings />} />
          <Route path="settings/usersrole-settings" element={<UsersRoles />} />
          <Route path="settings/booking-settings" element={<BookingsSettings />} />
          <Route path="settings/currency-settings" element={<CurrencySettings />} />
          <Route path="settings/email-settings" element={<EmailSettings />} />
          <Route path="settings/certificates-settings" element={<CertificatesSettings />} />
          <Route path="settings/chat-settings" element={<ChatSettings />} />
          <Route path="settings/importexport-settings" element={<ImportExport />} />
          <Route path="settings/system-settings" element={<SystemBackup />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
