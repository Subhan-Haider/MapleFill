import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from '../components/layout/AppLayout';

import DashboardPage from '../pages/DashboardPage';
import IdentityGeneratorPage from '../pages/IdentityGeneratorPage';
import CanadianAddressPage from '../pages/CanadianAddressPage';
import EmailGeneratorPage from '../pages/EmailGeneratorPage';
import PhoneGeneratorPage from '../pages/PhoneGeneratorPage';
import SmartAutoFillPage from '../pages/SmartAutoFillPage';
import SmartFormScannerPage from '../pages/SmartFormScannerPage';
import FormInspectorPage from '../pages/FormInspectorPage';
import FormValidationTesterPage from '../pages/FormValidationTesterPage';
import SandboxPage from '../pages/SandboxPage';
import ApiDataGeneratorPage from '../pages/ApiDataGeneratorPage';
import FakeApiResponseBuilderPage from '../pages/FakeApiResponseBuilderPage';
import DatabaseSeedGeneratorPage from '../pages/DatabaseSeedGeneratorPage';
import PrivacyTestModePage from '../pages/PrivacyTestModePage';
import SmartClipboardPage from '../pages/SmartClipboardPage';
import ProfileTemplatesPage from '../pages/ProfileTemplatesPage';
import WebsiteProfilesPage from '../pages/WebsiteProfilesPage';
import SettingsPage from '../pages/SettingsPage';
import DocumentationPage from '../pages/DocumentationPage';
import PrivacyPolicyPage from '../pages/PrivacyPolicyPage';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="identity" element={<IdentityGeneratorPage />} />
        <Route path="addresses" element={<CanadianAddressPage />} />
        <Route path="emails" element={<EmailGeneratorPage />} />
        <Route path="phones" element={<PhoneGeneratorPage />} />
        <Route path="autofill" element={<SmartAutoFillPage />} />
        <Route path="scanner" element={<SmartFormScannerPage />} />
        <Route path="inspector" element={<FormInspectorPage />} />
        <Route path="tester" element={<FormValidationTesterPage />} />
        <Route path="sandbox" element={<SandboxPage />} />
        <Route path="api-generator" element={<ApiDataGeneratorPage />} />
        <Route path="api-mock" element={<FakeApiResponseBuilderPage />} />
        <Route path="db-seeder" element={<DatabaseSeedGeneratorPage />} />
        <Route path="privacy-mode" element={<PrivacyTestModePage />} />
        <Route path="clipboard" element={<SmartClipboardPage />} />
        <Route path="templates" element={<ProfileTemplatesPage />} />
        <Route path="website-profiles" element={<WebsiteProfilesPage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="docs" element={<DocumentationPage />} />
        <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

