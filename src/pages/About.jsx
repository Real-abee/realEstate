export const About = () => {
  return (
    <div className="pt-32 pb-20 max-w-4xl mx-auto px-6 text-center">
      <h1 className="text-5xl font-bold mb-6">About Banah Realty</h1>
      <p className="text-lg text-gray-700 dark:text-gray-300 mb-8">We are a premier land consultancy firm in Kenya, dedicated to connecting investors with prime agricultural, residential, and commercial land.</p>
      <div className="grid md:grid-cols-2 gap-10 mt-12">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow"><h3 className="text-2xl font-bold text-[rgb(var(--color-primary))]">500+</h3><p>Plots Sold</p></div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow"><h3 className="text-2xl font-bold text-[rgb(var(--color-primary))]">12+</h3><p>Years Experience</p></div>
      </div>
    </div>
  );
};