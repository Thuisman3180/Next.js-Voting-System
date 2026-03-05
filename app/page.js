"use client"

import {useEffect, useRef, useState} from "react";
import {db} from "@/config/firebase";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { collection, getDocs } from "firebase/firestore";


export default function Home() {

    const voteForm = useRef(null);
    const [votes, setVotes] = useState([]);
    const [results, setResults] = useState([]);
    const [message, setMessage] = useState(null);


    const getVotes = async () => {
        const querySnapshot = await getDocs(collection(db, "votes"));
        let v = [];
        querySnapshot.forEach((doc) => {
            v.push(doc.data());
        });
        setVotes(v);

        const counts = {};
        v.forEach(vote => {
            counts[vote.name] = (counts[vote.name] || 0) + 1;
        });
        const totalVotes = v.length;
        const percentages = Object.entries(counts).map(([name, count]) => ({
            name,
            count,
            percentage: ((count / totalVotes) * 100).toFixed(1),
        }));
        setResults(percentages);
    }


    const vote = async () => {

        const email = voteForm.current.email.value.trim().toLowerCase();
        const name = voteForm.current.name.value.trim();

        if (!email || !name) {
            setMessage("Please fill in all fields!");
            return;
        }

        const docRef = doc(db, "votes", email);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            setMessage("Hey! You've already voted.");
            return;
        }
        setMessage(null);

        await setDoc(doc(db, "votes", email), {
            email: email,
            name: name,
        });

        setMessage("Thanks for voting!");
        await getVotes();
    }

    useEffect(() => {
        getVotes();
    }, [])




    return (
        <main>
            <>
                <form ref={voteForm}>
                    <input type="email" placeholder="Email" name="email"/>
                    <input type="text" placeholder="Name" name="name"/>
                    <button onClick={vote} type="button">Vote</button>
                </form>

                {message && <p>{message}</p>}

                <h3>Results</h3>
                <ul>
                    {results.map((r, index) => (
                        <li key={index}>
                            {r.name}: {r.count} votes ({r.percentage}%)
                        </li>
                    ))}
                </ul>
            </>
        </main>
    );
}
