function AboutPage() {
    return (
        <section>
            <h1> About TaskFlow</h1>

            <p>
                Taskflow is a perdonal task management application 
                bulit using React and Typescript.
            </p>

            <p>
                Users can create, view, update and delete tasks, manage
                properties and track their progress.
            </p>

            <p>
                Task data is initially retrieved from a JSON file and 
                changes are saved in browser storage.
            </p>
        </section>
    );
}
export default AboutPage;