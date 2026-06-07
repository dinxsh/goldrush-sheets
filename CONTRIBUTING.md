# Contributing to GoldRush Sheets

Thanks for your interest in contributing! Here's how you can help:

## Getting Started

1. **Fork** the repository on GitHub
2. **Clone** your fork locally
3. **Create** a new branch (`git checkout -b feature/your-feature`)
4. **Make** your changes
5. **Test** thoroughly
6. **Commit** with clear messages (`git commit -m "feat: add new feature"`)
7. **Push** to your fork (`git push origin feature/your-feature`)
8. **Open** a Pull Request

## Code Guidelines

### Google Apps Script
- Use strict equality (`===` not `==`)
- Add JSDoc comments to functions
- Keep functions small and focused
- Use try-catch for error handling
- Cache API responses when possible

### File Structure
```
src/
├── code.gs              # Main formulas
├── UI.gs                # Dialogs
├── Auth.gs              # Auth
├── GRClient.gs          # API client
├── Validators.gs        # Validation
├── ChainManager.gs      # Chains
├── Cache.gs             # Caching
└── Config.gs            # Config
```

## Testing

1. **Test on Google Sheets** first (primary platform)
2. **Test on Excel** for compatibility
3. **Test with sample addresses**:
   - `0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045` (Vitalik - high activity)
   - Your own addresses (variable data)

## Pull Request Checklist

- [ ] Code follows style guidelines
- [ ] Tests pass on both platforms
- [ ] Documentation updated
- [ ] No console errors
- [ ] Handles errors gracefully
- [ ] API key not exposed
- [ ] Commit messages are clear

## Issues

Report bugs with:
1. **Platform** (Google Sheets / Excel)
2. **Formula** used
3. **Error message** shown
4. **Example address/chain** that fails
5. **Steps to reproduce**

## Questions?

- Open a [GitHub Issue](https://github.com/dinxsh/goldrush-sheets/issues)
- Join [Discord Community](https://discord.gg/covalent)
- Email: support@covalenthq.com

---

**Thank you for making GoldRush Sheets better!** 🚀
