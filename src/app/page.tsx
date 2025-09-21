export default function HomePage() {
  return (
    <section className="grid md:grid-cols-2 gap-8 items-center text-center md:text-left">
      <div>
        <h1 className="text-4xl font-bold leading-snug">
          Welcome, I am <span className="text-blue-500">Intazar Khan</span>
        </h1>
        <p className="mt-4 text-gray-700">
          I specialize in creating elegant, scalable, and impactful web
          experiences that empower businesses to thrive in the digital era.
        </p>
      </div>
      <div className="flex justify-center">
        <img
          src="/khan.jpg"
          alt="Exercising"
          className="rounded-lg shadow-lg w-80"
        />
      </div>
    </section>
  );
}
