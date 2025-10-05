import Container from '../components/Container';

const Home = () => {
    return (
        <article className="py-10">
            <Container>
                {/* Hero Section */}
                <div className="py-16">
                    <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                        Welcome to <span className="text-blue-600">MyApp</span>
                    </h1>
                    <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                        Your future e-commerce destination. Experience seamless
                        authentication and get ready for an amazing shopping
                        experience.
                    </p>
                </div>
            </Container>
        </article>
    );
};

export default Home;
