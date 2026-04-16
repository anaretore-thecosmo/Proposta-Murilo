/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import ProposalPage from "@/components/ProposalPage";
import { Toaster } from "@/components/ui/sonner";

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950">
      <Toaster position="top-center" />
      <ProposalPage />
    </div>
  );
}
