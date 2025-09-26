import { User } from "@prisma/client";
import { AvatarProps } from "@radix-ui/react-avatar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Icons } from "@/components/shared/icon";

interface UserAvaterProps extends AvatarProps {
  user: Pick<User, "name" | "image">;
}

export function UserAvatar({ user, ...props }: UserAvaterProps) {
  return (
    <Avatar {...props}>
      {user.image ? (
        <AvatarImage src={user.image} alt={user.name || "User Avatar"} />
      ) : (
        <AvatarFallback>
          <Icons.user className="h-4 w-4" />
        </AvatarFallback>
      )}
    </Avatar>
  );
}
