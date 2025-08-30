import PillContainer from '../common/PillContainer';
import Image from 'next/image';

interface PostProps {
    profileImageUrl: string;
    username: string;
    timestamp: string;
    mood: string;
    text: string;
}

export default function Post({ profileImageUrl, username, timestamp, mood, text }: PostProps) {
    return (

        <PillContainer
            secondaryChildren={
                <div className="flex space-x-6.5 pt-2 mx-3.5 mb-1.5">
                    <button className="w-[18px] h-[18px] flex items-center justify-center">
                        <Image src="/post/heart.svg" alt="Like" width={18} height={18} className="w-[18px] h-[18px]" />
                    </button>
                    <button className="w-[18px] h-[18px] flex items-center justify-center">
                        <Image src="/post/comment-text.svg" alt="Comment" width={18} height={18} className="w-[18px] h-[18px]" />
                    </button>
                    <button className="w-[18px] h-[18px] flex items-center justify-center">
                        <Image src="/post/send-2.svg" alt="Send" width={18} height={18} className="w-[18px] h-[18px]" />
                    </button>
                </div>
            }>
            <div className="p-4 space-y-2.5 w-full">
                <div className="flex space-x-2.5">
                    <Image
                        src={profileImageUrl}
                        alt={`${username}'s profile`}
                        width={37}
                        height={37}
                        className="w-[37px] h-[37px] rounded-[7px] object-cover"
                    />
                    <div className="flex flex-col">
                        <span className="text-sm font-semibold text-black">{username}</span>
                        <span className="text-xs font-medium text-black/37">{timestamp}</span>
                    </div>
                </div>

                <div className="flex space-x-3.5">
                    <div className="w-[30px] h-[30px] rounded-full bg-[#F2F2F2] flex items-center justify-center flex-shrink-0">
                        <span className="text-[20px] font-bold text-center">{mood}</span>
                    </div>
                    <p className="text-[14px] font-medium text-black/83 leading-relaxed flex-1 pr-2">{text}</p>
                </div>
            </div>
        </PillContainer>
    );
}
