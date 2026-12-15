// Folder "about"+ "contact"
import Link from "next/link";

export default function MainPage()

{

    return(
        <main>
            <h1> 
                Home Page
            </h1>
            <p> This is the Home page </p>
            <Link href={"/registration"}>Go to Course Registration </Link>
            <br/>
        </main>
    );
}