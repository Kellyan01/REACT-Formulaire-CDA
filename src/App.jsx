import './App.css'
import { useActionState, useState } from 'react';

function Form({onSubmit}){
    function handleSubmit(formData){
        console.log(formData.get("pseudo"))
        console.log(formData.get("email"))
    }

    return <form action={handleSubmit}>
        <input type="text" name="pseudo" placeholder="Votre Pseudo" />
        <input type="text" name="email" placeholder="Votre Email" />
        <input type="submit" />
    </form>
}
 
function App(){
    // function handleSubmit(event, pseudo, email){
    //     event.preventDefault()
    //     console.log(pseudo)
    //     console.log(email)
    // }
 
    function submitAction(previousState, formData){
        const pseudo = formData.get('pseudo')
        const email = formData.get('email')
 
        console.log(pseudo + " - " + email)
        if(pseudo.trim() === ''){
            return { message: 'Erreur : le pseudo est obligatoire !',
                     success: false }
        }
 
        return { message: 'Inscription réussie !',
                 success: true }
    }
 
    const [state, formAction, isPending] = useActionState(
        submitAction,
        { message: '', success: false }
    )
 
    return <>
        <form action={formAction}>
            <input type="text" name="pseudo"
                placeholder="Votre Pseudo" />
            <input type="text" name="email"
                placeholder="Votre Email" />
            <button type="submit" disabled={isPending}>
                {isPending ? 'Envoi...' : 'Envoyer'}
            </button>
        </form>
        
        {state.message &&
            <p style={{color: state.success ? 'green' : 'red'}}>
                {state.message}
            </p>
        }

        {/* <Form onSubmit={handleSubmit}/> */}
    </>
}

export default App
