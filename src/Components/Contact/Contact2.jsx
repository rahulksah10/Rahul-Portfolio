import React from 'react'

const Contact2 = () => {
    const onSubmit = async (event) => {
        event.preventDefault();
        const formData = new FormData(event.target);

        formData.append("access_key", "1dc2052b-b6d1-422c-b1a1-d05224547b1d");

        const object = Object.fromEntries(formData);
        const json = JSON.stringify(object);

        const res = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json"
            },
            body: json
        }).then((res) => res.json());

        if (res.success) {
            console.log("Success", res);
        }
    };
    return (
        <form onSubmit={onSubmit} className='border flex flex-col' >
            <input className='border w-120 h-20   text-5xl '  type="text" name="name" />
            <input className='border w-120 h-20 '  type="email" name="email" />
            <textarea className='border w-120 h-20 '  name="message"></textarea>
            <button className='border w-120 h-20 '  type="submit">Submit Form</button>
        </form>
    )
}

export default Contact2
