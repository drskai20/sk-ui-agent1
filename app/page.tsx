export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-24">
      <h1 className="text-5xl font-bold mb-4">sk-ui-agent</h1>
      <p className="text-zinc-400 text-lg max-w-2xl text-center">
        A framework for agent-user interaction, enabling seamless, bi-directional event streaming
        and Generative UI.
      </p>
      <div className="mt-8 flex gap-4">
        <a href="/chat" className="bg-white text-black px-6 py-2 rounded-md font-medium hover:bg-zinc-200 transition-colors">
          Go to Chat
        </a>
        <button className="border border-zinc-700 px-6 py-2 rounded-md font-medium hover:bg-zinc-900 transition-colors">
          Join Discord
        </button>
      </div>
    </main>
  );
}
