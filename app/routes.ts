import { createBrowserRouter } from "react-router";

// Screen Directory
import { ScreenDirectoryScreen } from "./screens/ScreenDirectoryScreen";

// Auth & Onboarding
import { SplashScreen } from "./screens/auth/SplashScreen";
import { RoleSelectionScreen } from "./screens/auth/RoleSelectionScreen";
import { LoginScreen } from "./screens/auth/LoginScreen";
import { LinkElderScreen } from "./screens/auth/LinkElderScreen";

// Elder Screens
import { ElderHomeScreen } from "./screens/elder/ElderHomeScreen";
import { ElderOnboardingScreen } from "./screens/elder/ElderOnboardingScreen";
import { MedicineReminderScreen } from "./screens/elder/MedicineReminderScreen";
import { WellbeingCheckScreen } from "./screens/elder/WellbeingCheckScreen";
import { SOSActiveScreen } from "./screens/elder/SOSActiveScreen";

// Caregiver Screens
import { CaregiverDashboardScreen } from "./screens/caregiver/CaregiverDashboardScreen";
import { CaregiverOnboardingScreen } from "./screens/caregiver/CaregiverOnboardingScreen";
import { AlertsListScreen } from "./screens/caregiver/AlertsListScreen";
import { SOSDetailScreen } from "./screens/caregiver/SOSDetailScreen";
import { MedicinesListScreen } from "./screens/caregiver/MedicinesListScreen";
import { AddMedicineScreen } from "./screens/caregiver/AddMedicineScreen";
import { TasksListScreen } from "./screens/caregiver/TasksListScreen";
import { ReportsSummaryScreen } from "./screens/caregiver/ReportsSummaryScreen";
import { ElderProfileScreen } from "./screens/caregiver/ElderProfileScreen";

// Family Screens
import { FamilyDashboardScreen } from "./screens/family/FamilyDashboardScreen";
import { AlertsHistoryScreen } from "./screens/family/AlertsHistoryScreen";
import { MedicalRecordsScreen } from "./screens/family/MedicalRecordsScreen";

// Nurse Screens
import { AssignedEldersScreen } from "./screens/nurse/AssignedEldersScreen";
import { UpdateVitalsScreen } from "./screens/nurse/UpdateVitalsScreen";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: SplashScreen,
  },
  {
    path: "/directory",
    Component: ScreenDirectoryScreen,
  },
  {
    path: "/role-selection",
    Component: RoleSelectionScreen,
  },
  {
    path: "/login",
    Component: LoginScreen,
  },
  {
    path: "/link-elder",
    Component: LinkElderScreen,
  },
  // Elder Routes
  {
    path: "/elder/home",
    Component: ElderHomeScreen,
  },
  {
    path: "/elder/onboarding",
    Component: ElderOnboardingScreen,
  },
  {
    path: "/elder/medicine-reminder",
    Component: MedicineReminderScreen,
  },
  {
    path: "/elder/wellbeing-check",
    Component: WellbeingCheckScreen,
  },
  {
    path: "/elder/sos-active",
    Component: SOSActiveScreen,
  },
  // Caregiver Routes
  {
    path: "/caregiver/dashboard",
    Component: CaregiverDashboardScreen,
  },
  {
    path: "/caregiver/onboarding",
    Component: CaregiverOnboardingScreen,
  },
  {
    path: "/caregiver/alerts",
    Component: AlertsListScreen,
  },
  {
    path: "/caregiver/sos-detail",
    Component: SOSDetailScreen,
  },
  {
    path: "/caregiver/medicines",
    Component: MedicinesListScreen,
  },
  {
    path: "/caregiver/medicines/add",
    Component: AddMedicineScreen,
  },
  {
    path: "/caregiver/medicines/edit/:id",
    Component: AddMedicineScreen,
  },
  {
    path: "/caregiver/tasks",
    Component: TasksListScreen,
  },
  {
    path: "/caregiver/reports",
    Component: ReportsSummaryScreen,
  },
  {
    path: "/caregiver/elder-profile",
    Component: ElderProfileScreen,
  },
  // Family Routes
  {
    path: "/family/dashboard",
    Component: FamilyDashboardScreen,
  },
  {
    path: "/family/alerts-history",
    Component: AlertsHistoryScreen,
  },
  {
    path: "/family/medical-records",
    Component: MedicalRecordsScreen,
  },
  // Nurse Routes
  {
    path: "/nurse/assigned-elders",
    Component: AssignedEldersScreen,
  },
  {
    path: "/nurse/update-vitals/:id",
    Component: UpdateVitalsScreen,
  },
]);