
"use client";

import { useState } from "react";
import {
    UserRound,
    Mail,
    AtSign,
    ShieldCheck,
    KeyRound,
    Save,
    Ban,
    CheckCircle2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { UserDetails } from "@/services/user";
import { saveProfile } from "./actions";

interface UserDetailProps {
    detail: UserDetails;
}

export default function UserDetail({
    detail,
}: UserDetailProps) {
    const [username, setAccountUsername] = useState(detail.username);
    const [email, setAccountEmail] = useState(detail.email);

    const [givenName, setGivenName] = useState(detail.given_name);
    const [familyName, setFamilyName] = useState(detail.family_name);
    const [displayName, setDisplayName] = useState(detail.display_name);

    const [savingAccount, setSavingAccount] = useState(false);
    const [savingProfile, setSavingProfile] = useState(false);

    const initials =
        `${givenName.charAt(0)}${familyName.charAt(0)}`.toUpperCase();

    async function handleSaveAccount(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        setSavingAccount(true);

        try {

        } finally {
            setSavingAccount(false);
        }
    }

    async function handleSaveProfile(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        setSavingProfile(true);

        try {
            const result = await saveProfile({
                user_id: detail.user_id,
                given_name: givenName.trim(),
                family_name: familyName.trim(),
                display_name: displayName.trim(),
            });

            if (!result.success) {
                return;
            }
        } finally {
            setSavingProfile(false);
        }
    }

    async function onResetPassword(userId: string) {
        // Implement password reset logic here
    }

    return (
        <div className="space-y-5 p-4">

            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-4">
                    <Avatar className="size-14">
                        <AvatarImage
                            src={detail.avatar_url}
                            alt={displayName}
                        />
                        <AvatarFallback>
                            {initials || "U"}
                        </AvatarFallback>
                    </Avatar>

                    <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-semibold">
                                {displayName || "Unnamed User"}
                            </h3>

                            {/* <Badge
                                variant={isActive ? "default" : "secondary"}
                            >
                                {isActive ? "Active" : "Inactive"}
                            </Badge> */}
                        </div>

                        <p className="break-all text-xs text-muted-foreground">
                            User ID: {detail.user_id}
                        </p>
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    {/* <Button
                        variant="outline"
                        size="sm"
                        onClick={() =>
                            onToggleStatus(detail.user_id, !isActive)
                        }
                    >
                        {isActive ? (
                            <>
                                <Ban className="size-4" />
                                Deactivate
                            </>
                        ) : (
                            <>
                                <CheckCircle2 className="size-4" />
                                Activate
                            </>
                        )}
                    </Button> */}
                </div>
            </div>

            <Separator />

            {/* Account & Profile */}
            <div className="grid gap-4 lg:grid-cols-2">

                {/* Account Information */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-base">
                            <UserRound className="size-4" />
                            Account Information
                        </CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-4">
                        <form method="post" onSubmit={handleSaveAccount}>
                            <div className="space-y-2">
                                <Label htmlFor={`username-${detail.user_id}`}>
                                    Username
                                </Label>

                                <div className="relative">
                                    <AtSign className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                                    <Input
                                        id={`username-${detail.user_id}`}
                                        className="pl-9"
                                        value={detail.username}
                                        onChange={(e) =>
                                            setAccountUsername(e.target.value)
                                        }
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor={`email-${detail.user_id}`}>
                                    Email
                                </Label>

                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                                    <Input
                                        id={`email-${detail.user_id}`}
                                        type="email"
                                        className="pl-9"
                                        value={detail.email}
                                        onChange={(e) =>
                                            setAccountEmail(e.target.value)
                                        }
                                    />
                                </div>
                            </div>

                            <div className="flex justify-end pt-2">
                                <Button
                                    size="sm"
                                    type="submit"
                                    disabled={savingAccount}
                                >
                                    <Save className="size-4" />
                                    {savingAccount ? "Saving..." : "Save Account"}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>

                {/* Profile Information */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-base">
                            <UserRound className="size-4" />
                            Personal Profile
                        </CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-4">
                        <form method="post" onSubmit={handleSaveProfile}>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-2">
                                    <Label htmlFor={`given-${detail.user_id}`}>
                                        Given Name
                                    </Label>

                                    <Input
                                        id={`given-${detail.user_id}`}
                                        name="given_name"
                                        value={givenName}
                                        onChange={(e) =>
                                            setGivenName(e.target.value)
                                        }
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor={`family-${detail.user_id}`}>
                                        Family Name
                                    </Label>

                                    <Input
                                        id={`family-${detail.user_id}`}
                                        name="family_name"
                                        value={familyName}
                                        onChange={(e) =>
                                            setFamilyName(e.target.value)
                                        }
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor={`display-${detail.user_id}`}>
                                    Display Name
                                </Label>

                                <Input
                                    id={`display-${detail.user_id}`}
                                    name="display_name"
                                    value={displayName}
                                    onChange={(e) =>
                                        setDisplayName(e.target.value)
                                    }
                                />
                            </div>

                            <div className="flex justify-end pt-2">
                                <Button
                                    size="sm"
                                    type="submit"
                                    disabled={savingProfile}
                                >
                                    <Save className="size-4" />
                                    {savingProfile ? "Saving..." : "Save Profile"}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>

            {/* Security */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base">
                        <ShieldCheck className="size-4" />
                        Security
                    </CardTitle>
                </CardHeader>

                <CardContent>
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-3">
                            <div className="flex size-9 items-center justify-center rounded-md bg-muted">
                                <KeyRound className="size-4" />
                            </div>

                            <div className="space-y-1">
                                <p className="text-sm font-medium">
                                    Password
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    Reset this user&apos;s password
                                </p>
                            </div>
                        </div>

                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => onResetPassword(detail.user_id)}
                        >
                            Reset Password
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
