import {FC, useEffect, useState} from "react";

import {
    Armchair,
    CursorClick,
    Lightning,
    Package,
    User,
    UsersThree,
    WifiHigh,
} from "@phosphor-icons/react";
import {classNames} from "common";
import { Triggerable } from "@orion/nitro-renderer/packages/communication/src/messages";
import {useWired} from "hooks";
import {LocalizeText} from "api";

interface IconSourceSelectProps {
    triggerable?: Triggerable;
    nthSelectorForThisSource: number;
}

type SourceType = "furni" | "user";

const wiredSourceLangPrefix = "wiredparams.advanced.source.";

const IconSource = ({
                        sourceFor,
                        sourceCode,
                        onClick,
                        active,
                    }: {
    isMerged: boolean;
    sourceFor: SourceType;
    sourceCode: number;
    onClick: (sourceFor: SourceType, sourceCode: number) => void;
    active: boolean;
}) => {
    const iconMap = {
        0: Lightning,
        1: CursorClick,
        2: Package,
        3: WifiHigh,
        4: UsersThree,
        11: Lightning,
        12: CursorClick,
        13: Package,
        14: WifiHigh,
        15: Armchair
    };

    const Icon = iconMap[sourceCode];

    return (
        <div
            className={classNames("_Icon", "Icon", active && "Active")}
            onClick={() => onClick(sourceFor, sourceCode)}
        >
            <Icon size={20} weight={Icon == WifiHigh ? "bold" : "fill"}/>
        </div>
    );
};

const IconSourceSelect: FC<IconSourceSelectProps> = ({
                                                         nthSelectorForThisSource,
                                                     }) => {
    const { advancedOptions, advancedData, setAdvancedData } = useWired();

    const allowedSources = advancedOptions[nthSelectorForThisSource];
    const selectedSource = advancedData[nthSelectorForThisSource];

    const [selectedSourceIconCode, setSelectedSourceIconCode] = useState(selectedSource);

    const updateSelectionCode = (sourceCode: number) => {
        advancedData[nthSelectorForThisSource] = sourceCode;
        setAdvancedData([...advancedData]);
        setSelectedSourceIconCode(sourceCode);
    }

    const hasUserAllowedSource = allowedSources.some(code => code <= 10);
    const hasFurniAllowedSource = allowedSources.some(code => code >= 11);
    const isMergedSource = hasUserAllowedSource && hasFurniAllowedSource;

    const selectedSourceIsUser = selectedSourceIconCode <= 10;
    const selectedSourceIsFurni = selectedSourceIconCode >= 11;

    const sourceFor: SourceType = selectedSourceIsFurni? "furni" : "user";

    const [currentSourceFor, setCurrentSourceFor] = useState(sourceFor);
    const [selectedSourceType, setSelectedSourceType] = useState(sourceFor);

    const onClick = (thisSourceFor: SourceType, sourceCode: number) => {
        updateSelectionCode(sourceCode);
        setSelectedSourceType(thisSourceFor);
    };

    let sourceToMap: number[];
    let currentSourceText: () => string;

    const allowedUser = allowedSources.filter(code => code <= 10);
    const allowedFurni = allowedSources.filter(code => code >= 11);

    const isActive = (sourceCode) =>
            selectedSourceIconCode === sourceCode;

    if (currentSourceFor === "furni") {
        sourceToMap = allowedFurni;

        currentSourceText = () =>
            selectedSourceType == "furni"
                ? LocalizeText(wiredSourceLangPrefix + selectedSourceIconCode)
                : " ";
    } else {
        sourceToMap = allowedUser;
        currentSourceText = () =>
            selectedSourceType == "user" ? LocalizeText(wiredSourceLangPrefix + selectedSourceIconCode) : " ";
    }

    if (!sourceToMap) {
        console.debug("IconSourceSelect: No sources to map, returning null");
        return null;
    }

    const SwitchSourceFor = () => {
        const switchFor = (forSource: "furni" | "user") => {
            setCurrentSourceFor(forSource);
        };

        return (
            <div className={"SwitchContainer"}>
                <div className={"Switch"}>
                    <div
                        className={classNames(
                            "SwitchButton",
                            "Furni",
                            currentSourceFor === "furni" && "Active",
                        )}
                        onClick={() => switchFor("furni")}
                    >
                        <Armchair size={12} weight={"fill"}/>
                    </div>
                    <div
                        className={classNames(
                            "SwitchButton",
                            "User",
                            currentSourceFor === "user" && "Active",
                        )}
                        onClick={() => switchFor("user")}
                    >
                        <User size={12} weight={"fill"}/>
                    </div>
                </div>
            </div>
        );
    };

    console.debug({sourceToMap, allowedUser, allowedFurni, currentSourceFor, selectedSourceType, selectedSourceIconCode, selectedSourceIsUser, selectedSourceIsFurni});

    return (
        <div className={classNames("icon-source-select")}>
            {isMergedSource && <SwitchSourceFor/>}
            <div className={"Row"}>
                {sourceToMap.map((sourceCode) => (
                    <IconSource
                        isMerged={isMergedSource}
                        key={sourceCode}
                        sourceFor={currentSourceFor}
                        sourceCode={sourceCode}
                        active={isActive(sourceCode)}
                        onClick={onClick}
                    />
                ))}
            </div>
            <div className={"Text"}>{currentSourceText()}</div>
        </div>
    );
};

export default IconSourceSelect;
