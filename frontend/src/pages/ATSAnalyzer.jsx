import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

import PageHeader from '../components/common/PageHeader.jsx'
import AnalysisSection from '../components/atsAnalyzer/AnalysisSection.jsx'
import ComparisonCard from '../components/atsAnalyzer/ComparisonCard.jsx'
import KeywordChip from '../components/atsAnalyzer/KeywordChip.jsx'
import ScoreCard from '../components/atsAnalyzer/ScoreCard.jsx'
import SuggestionCard from '../components/atsAnalyzer/SuggestionCard.jsx'

import { useAtsAnalyzer } from '../hooks/useAtsAnalyzer.js'

function ATSAnalyzer() {
    const analyzer = useAtsAnalyzer()
    const inputRef = useRef(null)
    const location = useLocation()

    const result = analyzer.analysis

    useEffect(() => {
        const jobDescription =
            location.state?.jobDescription || ''

        if (jobDescription) {
            analyzer.setJobDescription(jobDescription)
        }
    }, [location.state, analyzer.setJobDescription])

    return (
        <>
            <PageHeader
                eyebrow="AI Resume Analysis"
                title="ATS Analyzer"
                description="Compare your resume against a target job description and identify the changes that matter."
            />

            <div className="space-y-8">

                <AnalysisSection
                    eyebrow="Analyze"
                    title="Resume & Job Description"
                >
                    <div className="grid gap-6 lg:grid-cols-2">

                        <div className="rounded-xl border border-[#dfe6df] bg-white p-6">
                            <p className="text-sm font-semibold text-[#24342f]">
                                Resume
                            </p>

                            <button
                                type="button"
                                onClick={() => inputRef.current?.click()}
                                className="mt-4 w-full rounded-md border-2 border-dashed border-[#cfdad3] px-5 py-8 text-sm font-semibold text-[#2f7a66] hover:bg-[#f7faf8]"
                            >
                                {analyzer.uploadedFile
                                    ? 'Replace Resume'
                                    : 'Upload PDF or DOCX'}
                            </button>

                            <input
                                ref={inputRef}
                                className="hidden"
                                type="file"
                                accept=".pdf,.docx"
                                onChange={(event) =>
                                    analyzer.handleFile(
                                        event.target.files?.[0],
                                    )
                                }
                            />

                            {analyzer.uploadedFile && (
                                <div className="mt-4 flex items-center justify-between rounded-md border border-[#dfe6df] bg-[#f9fbfa] p-4">
                                    <div>
                                        <p className="text-sm font-semibold text-[#17211d]">
                                            {analyzer.uploadedFile.name}
                                        </p>
                                        <p className="mt-1 text-xs text-[#7d8a84]">
                                            {analyzer.uploadedFile.type}
                                        </p>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={analyzer.removeFile}
                                        className="text-sm font-semibold text-[#a2432d]"
                                    >
                                        Remove
                                    </button>
                                </div>
                            )}

                            {analyzer.uploadedFile && (
                                <div className="mt-4 h-1.5 rounded bg-[#e5ebe8]">
                                    <div
                                        className="h-1.5 rounded bg-[#2f7a66]"
                                        style={{
                                            width: `${analyzer.uploadProgress}%`,
                                        }}
                                    />
                                </div>
                            )}
                        </div>

                        <div className="rounded-xl border border-[#dfe6df] bg-white p-6">
                            <label className="block">
                                <span className="text-sm font-semibold text-[#24342f]">
                                    Target Job Description
                                </span>

                                <textarea
                                    rows={12}
                                    value={analyzer.jobDescription}
                                    onChange={(event) =>
                                        analyzer.setJobDescription(
                                            event.target.value,
                                        )
                                    }
                                    placeholder="Paste the job description here..."
                                    className="mt-3 w-full resize-y rounded-md border border-[#cfdad3] px-4 py-3 text-sm leading-6 text-[#17211d] outline-none focus:border-[#2f7a66] focus:ring-4 focus:ring-[#e3f4ec]"
                                />
                            </label>
                        </div>
                    </div>

                    {analyzer.fileError && (
                        <p className="mt-4 text-sm text-[#b43d25]">
                            {analyzer.fileError}
                        </p>
                    )}

                    <div className="mt-6 flex justify-end">
                        <button
                            type="button"
                            onClick={analyzer.analyze}
                            disabled={
                                analyzer.analyzing ||
                                !analyzer.uploadedFile ||
                                !analyzer.jobDescription.trim()
                            }
                            className="rounded-md bg-[#192f2a] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0f201c] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {analyzer.analyzing
                                ? 'Analyzing...'
                                : 'Analyze Resume'}
                        </button>
                    </div>
                </AnalysisSection>

                {!result ? (
                    <div className="border border-dashed border-[#cfdad3] bg-white p-10 text-center text-sm text-[#7d8a84]">
                        Upload your resume and paste a target job description to see the analysis.
                    </div>
                ) : (
                    <>
                        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                            {result.scores.map((score) => (
                                <ScoreCard
                                    key={score.label}
                                    label={score.label}
                                    value={score.value}
                                    helper={score.helper}
                                />
                            ))}
                        </div>

                        <AnalysisSection
                            eyebrow="Keywords"
                            title="Keyword Analysis"
                        >
                            <div className="space-y-6">
                                <KeywordGroup
                                    title="Matched"
                                    items={result.keywordGroups.matched}
                                    tone="matched"
                                />

                                <KeywordGroup
                                    title="Missing"
                                    items={result.keywordGroups.missing}
                                    tone="missing"
                                />

                                <KeywordGroup
                                    title="Recommended"
                                    items={result.keywordGroups.recommended}
                                    tone="recommended"
                                />
                            </div>
                        </AnalysisSection>

                        <AnalysisSection
                            eyebrow="Formatting"
                            title="Formatting Review"
                        >
                            <div className="grid gap-4 md:grid-cols-2">
                                {result.formatChecks.map((item) => (
                                    <div
                                        key={item.label}
                                        className="rounded-lg border border-[#dfe6df] p-4"
                                    >
                                        <div className="flex justify-between gap-4">
                                            <h3 className="font-semibold">
                                                {item.label}
                                            </h3>

                                            <span className="text-sm capitalize">
                                                {item.status}
                                            </span>
                                        </div>

                                        <p className="mt-2 text-sm text-[#62716a]">
                                            {item.detail}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </AnalysisSection>

                        <AnalysisSection
                            eyebrow="Content"
                            title="Section Analysis"
                        >
                            <div className="grid gap-5 lg:grid-cols-2">
                                {result.contentSections.map((section) => (
                                    <ScoreCard
                                        key={section.title}
                                        label={section.title}
                                        value={section.score}
                                        helper={`Priority: ${section.priority}`}
                                    />
                                ))}
                            </div>
                        </AnalysisSection>

                        <AnalysisSection
                            eyebrow="Recommendations"
                            title="Suggested Improvements"
                        >
                            <div className="grid gap-4">
                                {result.suggestions.map((suggestion) => (
                                    <SuggestionCard
                                        key={suggestion.title}
                                        suggestion={suggestion}
                                    />
                                ))}
                            </div>
                        </AnalysisSection>

                        <AnalysisSection
                            eyebrow="Compatibility"
                            title="ATS Compatibility"
                        >
                            <div className="space-y-4">
                                {result.compatibilityMetrics.map((metric) => (
                                    <ComparisonCard
                                        key={metric.label}
                                        row={{
                                            label: metric.label,
                                            current: metric.value,
                                            optimized: metric.detail,
                                        }}
                                    />
                                ))}
                            </div>
                        </AnalysisSection>

                        <AnalysisSection
                            eyebrow="Comparison"
                            title="Current vs Optimized"
                        >
                            <div className="space-y-4">
                                {result.comparisonRows.map((row) => (
                                    <ComparisonCard
                                        key={row.label}
                                        row={row}
                                    />
                                ))}
                            </div>
                        </AnalysisSection>
                    </>
                )}
            </div>
        </>
    )
}

function KeywordGroup({ title, items, tone }) {
    return (
        <div>
            <h3 className="mb-3 font-semibold">
                {title}
            </h3>

            {items.length ? (
                <div className="flex flex-wrap gap-2">
                    {items.map((item) => (
                        <KeywordChip
                            key={item}
                            tone={tone}
                        >
                            {item}
                        </KeywordChip>
                    ))}
                </div>
            ) : (
                <p className="text-sm text-[#7d8a84]">
                    None detected.
                </p>
            )}
        </div>
    )
}

export default ATSAnalyzer