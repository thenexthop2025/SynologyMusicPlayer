# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.1] - 2025-10-12

### Added
- **Dynamic Credential Management**: Each user-server combination now uses unique credential identifiers for improved security
- **Fallback Storage**: Local encrypted backup when system keychain is unavailable
- **Automatic Session Refresh**: Sessions refresh automatically to maintain seamless connectivity
- **Multi-User Support**: Better support for multiple Synology NAS servers and user accounts
- **Enhanced Error Handling**: Better error recovery and user feedback for session-related issues
- **Detailed Status Notifications**: Users now receive clear feedback about login and session states
- **Machine-Specific Encryption**: Credentials are encrypted using machine-specific keys for added security
- **macOS Network Permissions**: Added proper network usage descriptions for better macOS integration
- **Bonjour Service Discovery**: Enhanced local network discovery capabilities

### Changed
- **Credential Management Architecture**: Refactored into a dedicated `CredentialManager` class
- **IPC Communication**: Enhanced communication between main and renderer processes
- **System Tray Integration**: Better system tray functionality and integration
- **User Experience**: Improved visual feedback during login and session restoration
- **Error Messages**: Better user guidance and error reporting

### Fixed
- **Credential Storage Issues**: Fixed potential credential storage problems on some systems
- **Session Restoration**: Improved session restoration reliability
- **Network Connectivity**: Enhanced error handling for network connectivity issues

### Technical Details
- Refactored credential management into a dedicated `CredentialManager` class
- Improved error handling and logging throughout the application
- Enhanced IPC communication between main and renderer processes
- Better visual feedback during login and session restoration
- Improved error messages and user guidance
- Enhanced reliability of automatic login functionality

## [0.1.0] - 2025-09-25

### Added
- Initial release
- Cross-platform desktop client for Synology Music Player
- Automatic session recovery and login state persistence
- System tray integration and global media key support
- Multi-language support (English/Chinese)
- Settings panel with comprehensive configuration options