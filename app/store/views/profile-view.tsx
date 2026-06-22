import type { AuthMode, SubmitHandler, User } from "../types";
import { Field, Panel } from "../components/ui";

export function ProfileView({
  authError,
  authMode,
  handleAuth,
  profileDraft,
  saveProfile,
  setAuthMode,
  setProfileDraft,
  signOut,
  user,
}: {
  authError: string;
  authMode: AuthMode;
  handleAuth: SubmitHandler;
  profileDraft: User;
  saveProfile: SubmitHandler;
  setAuthMode: (mode: AuthMode) => void;
  setProfileDraft: (user: User) => void;
  signOut: () => void;
  user: User | null;
}) {
  return (
    <Panel title={user ? "Profile" : "Login / Register"} eyebrow="Account">
      {user ? (
        <form className="grid gap-4 lg:grid-cols-2" onSubmit={saveProfile}>
          <Field
            label="Name"
            value={profileDraft.name}
            onChange={(value) => setProfileDraft({ ...profileDraft, name: value })}
          />
          <Field label="Email" value={profileDraft.email} readOnly />
          <Field
            label="Phone"
            value={profileDraft.phone}
            onChange={(value) => setProfileDraft({ ...profileDraft, phone: value })}
          />
          <Field
            label="Address"
            value={profileDraft.address}
            onChange={(value) => setProfileDraft({ ...profileDraft, address: value })}
          />
          <div className="flex flex-wrap gap-3 lg:col-span-2">
            <button
              className="h-11 rounded-md bg-stone-950 px-5 text-sm font-black text-white"
              type="submit"
            >
              Save profile
            </button>
            <button
              className="h-11 rounded-md border border-stone-300 px-5 text-sm font-black text-stone-800"
              type="button"
              onClick={signOut}
            >
              Sign out
            </button>
          </div>
        </form>
      ) : (
        <div className="grid gap-5 lg:grid-cols-[0.85fr_1fr]">
          <div className="rounded-lg bg-stone-950 p-5 text-white">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-200">
              Customer account
            </p>
            <h3 className="mt-3 text-3xl font-black">Create a profile to place orders.</h3>
            <p className="mt-4 text-sm leading-6 text-stone-300">
              Create an account to save your cart, wishlist, delivery details, and order
              history on this browser.
            </p>
          </div>
          <form className="space-y-4" onSubmit={handleAuth}>
            <div className="grid grid-cols-2 rounded-md border border-stone-300 p-1">
              {(["login", "register"] as AuthMode[]).map((mode) => (
                <button
                  className={`h-10 rounded text-sm font-black ${
                    authMode === mode ? "bg-stone-950 text-white" : "text-stone-700"
                  }`}
                  key={mode}
                  type="button"
                  onClick={() => setAuthMode(mode)}
                >
                  {mode === "login" ? "Login" : "Register"}
                </button>
              ))}
            </div>
            {authMode === "register" ? (
              <label className="block text-sm font-black">
                Name
                <input
                  className="mt-2 h-11 w-full rounded-md border border-stone-300 px-3 font-semibold outline-none focus:border-teal-700"
                  name="name"
                />
              </label>
            ) : null}
            <label className="block text-sm font-black">
              Email
              <input
                className="mt-2 h-11 w-full rounded-md border border-stone-300 px-3 font-semibold outline-none focus:border-teal-700"
                name="email"
                type="email"
              />
            </label>
            {authError ? <p className="text-sm font-bold text-rose-700">{authError}</p> : null}
            <button
              className="h-12 w-full rounded-md bg-teal-700 text-sm font-black text-white hover:bg-teal-800"
              type="submit"
            >
              {authMode === "login" ? "Login" : "Create account"}
            </button>
          </form>
        </div>
      )}
    </Panel>
  );
}
