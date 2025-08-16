import SocialSignIn from "../../../components/auth/social/sign-in";
import FormSignIn from "../../../components/forms/auth/sign-in";

export default function SignIn() {
    return (
        <div className="h-screen w-full flex items-center justify-center">
            <div className="p-6 rounded shadow-md bg-base-300 flex flex-row gap-4">
                <FormSignIn />
                <div className="divider divider-horizontal">OR</div>
                <SocialSignIn />
            </div>
        </div>
    );
}