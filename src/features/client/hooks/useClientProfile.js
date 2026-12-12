import { useCallback, useMemo, useState } from "react";
import { useAuth } from "../../auth/hooks/useAuth";

function createBaseProfile(user) {
    const createdAt = user.createdAt ? new Date(user.createdAt) : null;

    const joinedDate =
        createdAt && !Number.isNaN(createdAt.getTime())
            ? createdAt.toLocaleDateString("es-CO", {
                  month: "long",
                  year: "numeric",
              })
            : "";

    return {
        id: user.id,
        personalInfo: {
            firstName: user.firstName ?? "",
            lastName: user.lastName ?? "",
            email: user.email ?? "",
            phone: user.phone ?? "",
            avatarUrl: null,
            location: "",
            joinedDate,
        },
        reputation: {
            averageRating: 0,
            totalReviewsReceived: 0,
            tags: [],
        },
        loyaltyProgram: {
            currentPoints: 0,
            pointsToNextTier: 0,
            currentTier: "Sin nivel",
            nextTier: "",
            cashEquivalent: 0,
            progressPercentage: 0,
        },
        paymentMethods: [],
        paymentReceipts: [],
        favoriteSalons: [],
        favoritesCount: {
            salons: 0,
            stylists: 0,
        },
        beautyProfile: {
            hairType: "",
            skinType: "",
            allergies: [],
            preferredServices: [],
        },
        settings: {
            pushNotifications: false,
            whatsappReminders: false,
            marketingEmails: false,
        },
    };
}

function mergeProfileData(user, localData) {
    const baseProfile = createBaseProfile(user);

    if (!localData) return baseProfile;

    return {
        ...baseProfile,
        ...localData,
        personalInfo: {
            ...baseProfile.personalInfo,
            ...localData.personalInfo,
            firstName: baseProfile.personalInfo.firstName,
            lastName: baseProfile.personalInfo.lastName,
            email: baseProfile.personalInfo.email,
            phone: baseProfile.personalInfo.phone,
            joinedDate: baseProfile.personalInfo.joinedDate,
        },
    };
}

export function useClientProfile() {
    const { user, isLoading: isAuthLoading } = useAuth();

    const [localProfile, setLocalProfile] = useState(null);

    const profileData = useMemo(() => {
        if (!user) return null;

        const localData =
            localProfile?.userId === user.id ? localProfile.data : null;

        return mergeProfileData(user, localData);
    }, [user, localProfile]);

    const setProfileData = useCallback(
        (updater) => {
            if (!user) return;

            setLocalProfile((previousLocalProfile) => {
                const localData =
                    previousLocalProfile?.userId === user.id
                        ? previousLocalProfile.data
                        : null;

                const currentProfile = mergeProfileData(user, localData);

                const updatedProfile =
                    typeof updater === "function"
                        ? updater(currentProfile)
                        : updater;

                return {
                    userId: user.id,
                    data: updatedProfile,
                };
            });
        },
        [user],
    );

    return {
        setProfileData,
        profileData,
        isLoading: isAuthLoading,
        error: null,
    };
}
