import { useCallback, useEffect, useRef, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";

import { useAuth } from "./auth/AuthContext.jsx";
import AdminRoute from "./auth/AdminRoute.jsx";
import OwnerRoute from "./auth/OwnerRoute.jsx";
import ProtectedRoute from "./auth/ProtectedRoute.jsx";
import RosterManagerRoute from "./auth/RosterManagerRoute.jsx";
import PlayerRoute from "./auth/PlayerRoute.jsx";
import StaffRoute from "./auth/StaffRoute.jsx";
import Footer from "./components/layout/Footer.jsx";
import Navbar from "./components/layout/Navbar.jsx";
import SiteIntro from "./components/layout/SiteIntro.jsx";
import SeoManager from "./components/SeoManager.jsx";
import FloatingSupportButton from "./components/support/FloatingSupportButton.jsx";
import Account from "./pages/Account.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import AdminHighlights from "./pages/AdminHighlights.jsx";
import ExtensionMediaAdmin from "./pages/ExtensionMediaAdmin.jsx";
import AdminNews from "./pages/AdminNews.jsx";
import AIPrivacy from "./pages/AIPrivacy.jsx";
import BlockedAccount from "./pages/BlockedAccount.jsx";
import BotDashboard from "./pages/BotDashboard.jsx";
import Contacts from "./pages/Contacts.jsx";
import Collaborate from "./pages/Collaborate.jsx";
import DiscordBot from "./pages/DiscordBot.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx";
import FounderDashboard from "./pages/FounderDashboard.jsx";
import History from "./pages/History.jsx";
import CoFounderPasha from "./pages/CoFounderPasha.jsx";
import Highlights from "./pages/Highlights.jsx";
import Home from "./pages/Home.jsx";
import { Privacy, Terms } from "./pages/Legal.jsx";
import FaceitPrivacy from "./pages/FaceitPrivacy.jsx";
import Login from "./pages/Login.jsx";
import Matches from "./pages/Matches.jsx";
import TournamentPreview from "./pages/TournamentPreview.jsx";
import TournamentMatchLab from "./pages/TournamentMatchLab.jsx";
import TournamentTeamReviewLab from "./pages/TournamentTeamReviewLab.jsx";
import TournamentTeamLiveRead from "./pages/TournamentTeamLiveRead.jsx";
import TournamentBracketLive from "./pages/TournamentBracketLive.jsx";
import TournamentSharedBracket from "./pages/TournamentSharedBracket.jsx";
import OwnerTournaments from "./pages/OwnerTournaments.jsx";
import TournamentsShowcase from "./pages/TournamentsShowcase.jsx";
import News from "./pages/News.jsx";
import NotFound from "./pages/NotFound.jsx";
import OwnerDiscord from "./pages/OwnerDiscord.jsx";
import OwnerRoster from "./pages/OwnerRoster.jsx";
import OwnerShop from "./pages/OwnerShop.jsx";
import OwnerUsers from "./pages/OwnerUsers.jsx";
import PaddleCheckout from "./pages/PaddleCheckout.jsx";
import Partners from "./pages/Partners.jsx";
import PlayerTactics from "./pages/PlayerTactics.jsx";
import Register from "./pages/Register.jsx";
import ResetPassword from "./pages/ResetPassword.jsx";
import Shop from "./pages/Shop.jsx";
import SharedTactic from "./pages/SharedTactic.jsx";
import Support from "./pages/Support.jsx";
import Team from "./pages/Team.jsx";
import UserSearch from "./pages/UserSearch.jsx";
import PublicMemberProfile from "./pages/PublicMemberProfile.jsx";

import "./App.css";
import "./styles/Typography.css";

export default function App() {
  const location = useLocation();
  const { user, loading, isBlocked } = useAuth();

  const [showIntro, setShowIntro] = useState(location.pathname === "/");
  const initialViewWasPositionedRef = useRef(false);
  const introIsActive = showIntro && location.pathname === "/";

  useEffect(() => {
    const previousScrollRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";

    return () => {
      window.history.scrollRestoration = previousScrollRestoration;
    };
  }, []);

  useEffect(() => {
    if (!introIsActive && location.pathname !== "/") {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }
  }, [location.pathname, introIsActive]);

  const showRosterAsInitialView = useCallback(() => {
    if (initialViewWasPositionedRef.current || location.pathname !== "/") {
      return;
    }

    const rosterSection = document.getElementById("roster");
    if (!rosterSection) return;

    initialViewWasPositionedRef.current = true;

    const navbarHeight =
      document.querySelector(".navbar")?.getBoundingClientRect().height ?? 0;

    const rosterTop =
      window.scrollY +
      rosterSection.getBoundingClientRect().top -
      navbarHeight;

    window.scrollTo({
      top: Math.max(0, rosterTop),
      left: 0,
      behavior: "auto",
    });
  }, [location.pathname]);

  const closeIntro = useCallback(() => {
    setShowIntro(false);

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(showRosterAsInitialView);
    });
  }, [showRosterAsInitialView]);

  if (!loading && user && isBlocked && location.pathname !== "/blocked") {
    return <Navigate to="/blocked" replace />;
  }

  return (
    <div
      className={`app-shell${
        introIsActive ? " app-shell-loading" : " app-shell-ready"
      }`}
    >
      <SeoManager />

      {introIsActive && <SiteIntro onFinish={closeIntro} />}

      <Navbar />

      {!introIsActive ? <FloatingSupportButton /> : null}

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/team" element={<Team />} />
          <Route path="/team/academy" element={<Team initialRoster="academy" />} />
          <Route path="/matches" element={<Matches />} />
          <Route path="/tournaments" element={<TournamentsShowcase />} />
          <Route path="/tournaments/share" element={<TournamentSharedBracket />} />
          <Route path="/owner/tournaments-preview" element={<OwnerRoute><TournamentPreview /></OwnerRoute>} />
          <Route path="/owner/tournaments-match-lab" element={<OwnerRoute><TournamentMatchLab /></OwnerRoute>} />
          <Route path="/owner/tournaments-teams" element={<OwnerRoute><TournamentTeamReviewLab /></OwnerRoute>} />
          <Route path="/owner/tournaments-team-applications" element={<OwnerRoute><TournamentTeamLiveRead /></OwnerRoute>} />
          <Route path="/owner/tournaments-bracket" element={<OwnerRoute><TournamentBracketLive /></OwnerRoute>} />
          <Route path="/owner/tournaments" element={<OwnerRoute><OwnerTournaments /></OwnerRoute>} />
          <Route path="/news" element={<News />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/collaborate" element={<Collaborate />} />
          <Route path="/discord" element={<DiscordBot />} />
          <Route path="/history" element={<History />} />
          <Route path="/history/pasha-bas" element={<CoFounderPasha />} />
          <Route path="/highlights" element={<Highlights />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/support" element={<Support />} />
          <Route path="/tactics/share/:token" element={<SharedTactic />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/privacy/faceit" element={<FaceitPrivacy />} />
          <Route path="/privacy/ai" element={<AIPrivacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/blocked" element={<BlockedAccount />} />

          <Route
            path="/bot/dashboard"
            element={
              <ProtectedRoute>
                <BotDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/account"
            element={
              <ProtectedRoute>
                <Account />
              </ProtectedRoute>
            }
          />

          <Route
            path="/users"
            element={
              <ProtectedRoute>
                <UserSearch />
              </ProtectedRoute>
            }
          />

          <Route
            path="/users/:accountId"
            element={
              <ProtectedRoute>
                <PublicMemberProfile />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          />

          <Route
            path="/admin/highlights"
            element={
              <AdminRoute>
                <AdminHighlights />
              </AdminRoute>
            }
          />

          <Route
            path="/admin/news"
            element={
              <StaffRoute>
                <AdminNews />
              </StaffRoute>
            }
          />

          <Route
            path="/admin/extension-media"
            element={
              <OwnerRoute>
                <ExtensionMediaAdmin />
              </OwnerRoute>
            }
          />

          <Route
            path="/founder"
            element={
              <OwnerRoute>
                <FounderDashboard />
              </OwnerRoute>
            }
          />

          <Route
            path="/owner/users"
            element={
              <AdminRoute>
                <OwnerUsers />
              </AdminRoute>
            }
          />

          <Route
            path="/owner/shop"
            element={
              <AdminRoute>
                <OwnerShop />
              </AdminRoute>
            }
          />

          <Route
            path="/owner/roster"
            element={
              <RosterManagerRoute>
                <OwnerRoster />
              </RosterManagerRoute>
            }
          />

          <Route
            path="/control/roster"
            element={
              <RosterManagerRoute>
                <OwnerRoster />
              </RosterManagerRoute>
            }
          />

          <Route
            path="/player/tactics"
            element={
              <PlayerRoute>
                <PlayerTactics />
              </PlayerRoute>
            }
          />

          <Route
            path="/owner/discord"
            element={
              <AdminRoute>
                <OwnerDiscord />
              </AdminRoute>
            }
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}
