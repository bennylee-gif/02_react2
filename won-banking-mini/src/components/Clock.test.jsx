import { render, screen, act } from '@testing-library/react'
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import Clock from './Clock'

describe('Clock 컴포넌트 테스트', () => {
  beforeEach(() => {
    // Vitest 가상 타이머 설정
    vi.useFakeTimers()
  })

  afterEach(() => {
    // 가상 타이머 해제
    vi.useRealTimers()
  })

  it('초기 렌더링 시 현재 한국 표준시 형태로 화면에 보여준다', () => {
    // Given: 고정 시간(2026-01-01 09:00:00) 설정
    const mockDate = new Date(2026, 0, 1, 9, 0, 0)
    vi.setSystemTime(mockDate)

    // When: Clock 컴포넌트 렌더링
    render(<Clock />)

    // Then: 화면에 해당 시간 및 muted 클래스 확인
    const timeElement = screen.getByText(mockDate.toLocaleTimeString('ko-KR'))
    
    // toBeInDocument -> toBeInTheDocument 로 수정
    expect(timeElement).toBeInTheDocument()
    expect(timeElement).toHaveClass('muted')
  })

  it('1초가 지나면 화면의 시간이 1초 늘어난 값으로 갱신된다', () => {
    // Given: 기준 시간 설정 및 렌더링
    const mockDate = new Date(2026, 0, 1, 9, 0, 0)
    vi.setSystemTime(mockDate)
    render(<Clock />)

    // 초기 시간 검증
    expect(screen.getByText('오전 9:00:00')).toBeInTheDocument()

    // When: 타이머 1초(1000ms) 전진
    act(() => {
      vi.advanceTimersByTime(1000)
    })

    // Then: 1초 후 갱신된 시간 검증
    expect(screen.getByText('오전 9:00:01')).toBeInTheDocument()
  })

  it('컴포넌트가 언마운트되면 등록되어 있던 타이머(setInterval)를 정리(clear)한다', () => {
    // Given: clearInterval 스파이 생성 및 렌더링
    const clearIntervalSpy = vi.spyOn(window, 'clearInterval')
    const { unmount } = render(<Clock />)

    // When: 컴포넌트 언마운트
    unmount()

    // Then: clearInterval 실행 검증
    expect(clearIntervalSpy).toHaveBeenCalled()

    clearIntervalSpy.mockRestore()
  })
})